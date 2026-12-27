// What customers download. The files are in GitHub releases (Hanzg20/ourea-releases): too big for
// Cloudflare Pages (25 MB a file). www.si-sky.com/downloads/ourea/ offers the same Windows file.
// Change version, size, sha256 and url together; gs-ssp tools/ourea-installer/build.sh prints them.
export const OUREA_WINDOWS = {
  version: '0.9.6',
  size: '55 MB',
  sha256: 'a7eb079b1a57b4a5a810e907304aaa50647108b1b17f88b415dd40e2fae803f2',
  url: 'https://github.com/Hanzg20/ourea-releases/releases/download/v0.9.6/Ourea-Setup-0.9.6.exe',
};
// The PINs of the sample restaurant are not on the page or in the apps: visitors ask for them by email.
export const OUREA_ANDROID = {
  version: '1.0.3',
  size: '38 MB',
  sha256: '6fa05b45be94eb2abb5750b4e16ae5cfee60a4b5de2b4c28fdaa1787f81ccdd0',
  url: 'https://github.com/Hanzg20/ourea-releases/releases/download/android-v1.0.3/Ourea-1.0.3.apk',
};
