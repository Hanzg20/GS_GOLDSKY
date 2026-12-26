// What customers download. The files are in GitHub releases (Hanzg20/ourea-releases): too big for
// Cloudflare Pages (25 MB a file). www.si-sky.com/downloads/ourea/ offers the same Windows file.
// Change version, size, sha256 and url together; gs-ssp tools/ourea-installer/build.sh prints them.
export const OUREA_WINDOWS = {
  version: '0.9.3',
  size: '55 MB',
  sha256: 'cd08f7b084fdec86f1f73d031187e1bb31dfe6dd4ba43da3f3119a53d9de98c2',
  url: 'https://github.com/Hanzg20/ourea-releases/releases/download/v0.9.3/Ourea-Setup-0.9.3.exe',
};
// Android: no public download yet. The app has no demo restaurant, stops at the staff PIN and registers
// the device with our back office, so its card asks people to talk to us instead.
