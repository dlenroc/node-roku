export type Target = {
  id: number;
  name: string;
  /**
   * `true` if commands are sent to this target by default.
   */
  selected: boolean;
};
