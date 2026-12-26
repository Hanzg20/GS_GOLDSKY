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
  version: '1.0.2',
  size: '38 MB',
  sha256: '7a80863958b5bf897d960a14e65ac52dcb022384a3c80ac4e5891ae007ed07a2',
  url: 'https://github.com/Hanzg20/ourea-releases/releases/download/android-v1.0.2/Ourea-1.0.2.apk',
};
