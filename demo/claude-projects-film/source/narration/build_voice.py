#!/usr/bin/env python3
"""Place one TTS line per film chapter, then write narration.wav + segments.

Chapter i starts at i * 6 s. Each line is synthesized on its own so the
measured duration drives the real start/end written into narration.json.
"""
import hashlib
import json
import pathlib
import subprocess

HERE = pathlib.Path(__file__).resolve().parent
PROJECT = HERE.parent
VOICE = "zh-CN-YunxiNeural"
CHAPTER = 6.0
LEAD = 0.45          # speech starts just after the cut
TAIL = 0.12          # keep this much air before the next chapter
SR = 48000


def ffprobe_duration(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True).stdout.strip()
    return float(out)


def to_wav(src, dst):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(src), "-ac", "2", "-ar", str(SR),
                    "-c:a", "pcm_s16le", str(dst)], check=True)


def main():
    lines = [l.strip() for l in (HERE / "script.txt").read_text(encoding="utf-8").splitlines() if l.strip()]
    clips, segments = [], []
    for i, text in enumerate(lines):
        mp3 = HERE / f"s{i + 1}.mp3"
        wav = HERE / f"s{i + 1}.wav"
        if not mp3.exists():
            subprocess.run(["edge-tts", "--voice", VOICE, "--text", text, "--write-media", str(mp3)], check=True)
        to_wav(mp3, wav)
        dur = ffprobe_duration(wav)
        start = i * CHAPTER + LEAD
        end = start + dur
        limit = i * CHAPTER + CHAPTER - TAIL
        if end > limit:
            raise SystemExit(f"line {i + 1} runs past its chapter: {end:.2f} > {limit:.2f}")
        clips.append((wav, start))
        segments.append({"id": f"s{i + 1}", "text": text, "start": round(start, 3), "end": round(end, 3)})

    args, filters, labels = [], [], []
    total = CHANNEL = len(clips)
    filters.append(f"anullsrc=r={SR}:cl=stereo:d={total * CHAPTER}[bed]")
    labels.append("[bed]")
    for idx, (wav, start) in enumerate(clips):
        args += ["-i", str(wav)]
        ms = int(round(start * 1000))
        filters.append(f"[{idx}:a]adelay={ms}|{ms}[v{idx}]")
        labels.append(f"[v{idx}]")
    filters.append(
        f"{''.join(labels)}amix=inputs={len(labels)}:duration=first:normalize=0,"
        f"atrim=duration={total * CHAPTER},aresample={SR}[out]")
    wav_out = HERE / "narration.wav"
    subprocess.run(["ffmpeg", "-y", "-v", "error", *args, "-filter_complex", ";".join(filters),
                    "-map", "[out]", "-ac", "2", "-ar", str(SR), "-c:a", "pcm_s16le", str(wav_out)], check=True)

    duration = ffprobe_duration(wav_out)
    (HERE / "segments.json").write_text(json.dumps(segments, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    audio_dir = PROJECT / "audio"
    audio_dir.mkdir(exist_ok=True)
    target = audio_dir / "narration.wav"
    target.write_bytes(wav_out.read_bytes())
    meta = {
        "version": 1,
        "source": {
            "type": "user-script",
            "provenance": "agent-drafted-at-user-request",
            "note": "Script drafted by the agent when the user asked for a narrated cut; the user has not edited it.",
            "file": "narration/script.txt",
            "sha256": hashlib.sha256((HERE / "script.txt").read_bytes()).hexdigest(),
            "tts": {"provider": "edge-tts", "voice": VOICE, "rate": "+0%"},
        },
        "alignment": "tts-segments",
        "duration": round(duration, 3),
        "file": "audio/narration.wav",
        "audioSha256": hashlib.sha256(target.read_bytes()).hexdigest(),
        "segments": segments,
        "missing": [],
    }
    (audio_dir / "narration.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"narration.wav {duration:.3f}s · {len(segments)} segments")


if __name__ == "__main__":
    main()
