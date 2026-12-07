/** Name without a trailing "(…)" note: "Opta Sports (by Stats Perform)" -> "Opta Sports". */
export const getCompanyShortName = (name: string) => name.split(" (")[0];

/** "ShellLogix" -> "SL", "Opta Sports (by Stats Perform)" -> "OS". */
export const getCompanyInitials = (name: string) =>
  (getCompanyShortName(name).match(/[A-Z]/g) ?? [name[0]]).slice(0, 2).join("");
