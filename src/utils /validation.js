export const isValidFile = (file, type = "video") => {
  if (!file) return false;
  if (type === "video") return file.type.startsWith("video/");
  if (type === "image") return file.type.startsWith("image/");
  return false;
};
