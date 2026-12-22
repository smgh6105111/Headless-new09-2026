export async function getWordPressSummary(apiUrl) {
  if (!apiUrl) return { error: "Missing API URL" };

  try {
    const response = await fetch(`${apiUrl}/wp-json/wp/v2/types`);
    if (!response.ok) throw new Error(`WP API Error: ${response.status}`);

    const typesData = await response.json();
    const typeKeys = Array.isArray(typesData)
      ? typesData.map((t) => t.name)
      : Object.keys(typesData);

    const ignoredTypes = [
      "attachment",
      "wp_block",
      "wp_template",
      "wp_template_part",
      "wp_navigation",
      "wp_global_styles",
      "wp_font_face",
      "wp_font_family",
      "nav_menu_item",
      "wp_router_page",
    ];

    const activeTypeKeys = typeKeys.filter(
      (key) => !ignoredTypes.includes(key),
    );

    const typeDetailsPromises = activeTypeKeys.map(async (typeName) => {
      try {
        // STRATEGY:
        // 1. Try the exact name provided by WordPress (Most likely to work)
        let res = await fetch(
          `${apiUrl}/wp-json/wp/v2/${typeName}?per_page=100`,
        );

        // 2. If that fails (404), try adding an 's' (The "Guessing" fallback)
        if (!res.ok) {
          const pluralName = typeName.endsWith("s") ? typeName : `${typeName}s`;
          res = await fetch(
            `${apiUrl}/wp-json/wp/v2/${pluralName}?per_page=100`,
          );
        }

        // 3. If it still fails, it's a real 404, return 0 quietly
        if (!res.ok) return { name: typeName, count: 0 };

        const items = await res.json();
        return {
          name: typeName,
          count: Array.isArray(items) ? items.length : 0,
        };
      } catch (err) {
        return { name: typeName, count: 0 };
      }
    });

    const detailedTypes = await Promise.all(typeDetailsPromises);

    const postObj = detailedTypes.find((t) => t.name === "post");
    const pageObj = detailedTypes.find((t) => t.name === "page");

    return {
      stats: detailedTypes,
      postCount: postObj ? postObj.count : 0,
      pageCount: pageObj ? pageObj.count : 0,
    };
  } catch (error) {
    console.error("Critical Error in wp-audit-helper:", error);
    return { error: error.message };
  }
}
