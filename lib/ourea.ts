// What customers download. The files are in GitHub releases (Hanzg20/ourea-releases): too big for
// Cloudflare Pages (25 MB a file). www.si-sky.com/downloads/ourea/ offers the same Windows file.
// Change version, size, sha256 and url together; gs-ssp tools/ourea-installer/build.sh prints them.
export const OUREA_WINDOWS = {
  version: '0.9.5',
  size: '55 MB',
  sha256: '5065377cbf7e322923b5241807a2e778c98eb10d81a7e514c830bcd8377f4e4e',
  url: 'https://github.com/Hanzg20/ourea-releases/releases/download/v0.9.5/Ourea-Setup-0.9.5.exe',
};
// The PINs of the sample restaurant are not on the page or in the apps: visitors ask for them by email.
export const OUREA_ANDROID = {
  version: '1.0.1',
  size: '38 MB',
  sha256: '756f8a9efcf777125c2131e69aa58e48b1e6028fb42aee43ae4833b5fad38ec3',
  url: 'https://github.com/Hanzg20/ourea-releases/releases/download/android-v1.0.1/Ourea-1.0.1.apk',
};
