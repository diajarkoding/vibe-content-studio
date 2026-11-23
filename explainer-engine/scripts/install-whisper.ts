import { downloadWhisperModel, installWhisperCpp } from "@remotion/install-whisper-cpp";
import { WHISPER_DIR, WHISPER_MODEL, WHISPER_VERSION } from "./lib/common";

await installWhisperCpp({ to: WHISPER_DIR, version: WHISPER_VERSION, printOutput: true });
await downloadWhisperModel({ model: WHISPER_MODEL, folder: WHISPER_DIR });
console.log(`✓ whisper.cpp ${WHISPER_VERSION} + model ${WHISPER_MODEL} di ${WHISPER_DIR}`);
