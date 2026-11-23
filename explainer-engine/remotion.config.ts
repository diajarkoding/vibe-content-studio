import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg"); // default, paling cepat
Config.setCodec("h264"); // default
Config.setConcurrency("50%"); // titik awal, lalu tuning (npx remotion benchmark)
Config.setHardwareAcceleration("if-possible"); // VideoToolbox di macOS
// Audio VO per episode ada di episodes/<dir>/vo/*.wav → staticFile("<dir>/vo/scene-01.wav")
Config.setPublicDir("episodes");
