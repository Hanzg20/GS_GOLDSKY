// What customers download. The files are in GitHub releases (Hanzg20/ourea-releases): too big for
// Cloudflare Pages (25 MB a file). www.si-sky.com/downloads/ourea/ offers the same Windows file.
// Change version, size, sha256 and url together; gs-ssp tools/ourea-installer/build.sh prints them.
export const OUREA_WINDOWS = {
  version: '0.9.4',
  size: '55 MB',
  sha256: '11c22420c682f90c9da78b4c6571ad005a9dc33578579eb9ce8fd3bc094f47ad',
  url: 'https://github.com/Hanzg20/ourea-releases/releases/download/v0.9.4/Ourea-Setup-0.9.4.exe',
};
// The PINs of the sample restaurant are not on the page or in the apps: visitors ask for them by email.
export const OUREA_ANDROID = {
  version: '1.0.0',
  size: '38 MB',
  sha256: '4837122d03a20fa8fb1fc64f1cf65b5cd563b570f8b541d32b313db292e77268',
  url: 'https://github.com/Hanzg20/ourea-releases/releases/download/android-v1.0.0/Ourea-1.0.0.apk',
};
