export default async function handler(req, res) {
  const { type, username } = req.query;

  if (!username) {
    return res.status(400).json({ error: "Username required" });
  }

  // TikTok (real profile image via public data)
  if (type === "tiktok") {
    try {
      const response = await fetch(`https://www.tiktok.com/@${username}`);
      const html = await response.text();

      const match = html.match(/"avatarLarger":"([^"]+)"/);

      if (match) {
        return res.status(200).json({
          name: username,
          avatar: match[1].replace(/\\u002F/g, "/"),
        });
      }
    } catch (e) {}
  }

  // Cash App (NO real API → fallback avatar)
  return res.status(200).json({
    name: username,
    avatar: "/default-avatar.png", // your fallback image
  });
}
