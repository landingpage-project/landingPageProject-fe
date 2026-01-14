export const useSubdomain = () => {
  const hostName = window.location.hostname;

  const systemDomain = import.meta.env.VITE_SYSTEM_DOMAIN || "lvh.me:5173";

  // kiểm tra xem hostName có phải là systemDomain hay localhost hay www.systemDomain không
  if (
    hostName === systemDomain ||
    hostName === "localhost" ||
    hostName === "www" + systemDomain
  )
    return "";

  // tách lấy subdomain
  const parts = hostName.split(".");
  if (parts.length >= 2) return parts[0];

  return null;
};
