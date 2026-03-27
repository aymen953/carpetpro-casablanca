
const { getStore } = require("@netlify/blobs");

const STORE_NAME = "carpetpro-site";
const DATA_KEY = "site-data";

const defaultData = {
  services: [
    {
      id: "svc-rideaux",
      name: "Nettoyage des rideaux",
      price: "À définir",
      icon: "🪟",
      description: "Nettoyage soigné des rideaux avec traitement adapté au tissu."
    },
    {
      id: "svc-mobilier",
      name: "Nettoyage des mobiliers tissus",
      price: "À définir",
      icon: "🛋️",
      description: "Canapés, fauteuils et assises en tissu avec nettoyage ciblé."
    },
    {
      id: "svc-matelas",
      name: "Nettoyage de matelas",
      price: "À définir",
      icon: "🛏️",
      description: "Nettoyage de matelas pour aider à éliminer poussière et taches du quotidien."
    }
  ],
  gallery: [],
  reviews: [
    {
      id: "review-1",
      name: "Client satisfait",
      text: "Service sérieux, propre et rapide. Le résultat sur les tissus était vraiment visible."
    }
  ],
  links: {
    whatsapp: "https://wa.me/212666341694",
    instagram: "https://www.instagram.com/reel/DLADbjFI4p2/?igsh=NzBodGNyeTU0Z3Nj",
    tiktok: "https://www.tiktok.com/@net.cana?_r=1&_t=ZS-950oA1Zf2Rw"
  }
};

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    },
    body: JSON.stringify(body)
  };
}

function isAuthorized(event) {
  const expected = process.env.ADMIN_PASSWORD;
  const provided = event.headers["x-admin-password"] || event.headers["X-Admin-Password"];
  return Boolean(expected && provided && expected === provided);
}

exports.handler = async (event) => {
  try {
    const store = getStore(STORE_NAME);

    if (event.httpMethod === "GET") {
      const saved = await store.get(DATA_KEY, { type: "json" });
      if (!saved) {
        await store.setJSON(DATA_KEY, defaultData);
        return json(200, defaultData);
      }
      return json(200, saved);
    }

    if (event.httpMethod === "POST") {
      if (!isAuthorized(event)) return json(401, { error: "Unauthorized" });
      const body = JSON.parse(event.body || "{}");
      await store.setJSON(DATA_KEY, body);
      return json(200, body);
    }

    return json(405, { error: "Method not allowed" });
  } catch (error) {
    return json(500, { error: error.message || "Server error" });
  }
};
