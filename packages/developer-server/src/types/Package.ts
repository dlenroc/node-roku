export type Package = {
  id: string;

  /**
   * `channel` for apps and `dcl` for component libraries.
   */
  appType: 'channel' | 'dcl';
  archiveFileName: string;
  fileType: 'zip' | 'squashfs' | 'cramfs';
  location: 'nvram' | 'sdcard';
  md5: string;

  /**
   * Path to the signed package, empty if the app is not packaged.
   */
  pkgPath: string;

  /**
   * Size in bytes.
   */
  size: string;
};
