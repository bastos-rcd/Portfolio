migrate(
  (app) => {
    try {
      const users = app.findCollectionByNameOrId("users");
      app.delete(users);
    } catch (_) {}

    const technologies = new Collection({
      type: "base",
      name: "technologies",
      listRule: "",
      viewRule: "",
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { type: "text", name: "name", required: true, presentable: true },
        { type: "text", name: "icon", required: true },
      ],
    });
    app.save(technologies);

    const projects = new Collection({
      type: "base",
      name: "projects",
      listRule: "",
      viewRule: "",
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { type: "text", name: "name", required: true, presentable: true },
        { type: "text", name: "description", required: true },
        {
          type: "file",
          name: "image",
          maxSelect: 1,
          maxSize: 5242880,
          mimeTypes: ["image/png", "image/jpeg", "image/webp"],
          thumbs: ["640x0"],
        },
        { type: "url", name: "link" },
        {
          type: "relation",
          name: "technologies",
          collectionId: technologies.id,
          maxSelect: 3,
        },
      ],
    });
    app.save(projects);

    const profile = new Collection({
      type: "base",
      name: "profile",
      listRule: "",
      viewRule: "",
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { type: "text", name: "name", required: true, presentable: true },
        { type: "text", name: "job", required: true },
        { type: "text", name: "about" },
        {
          type: "file",
          name: "avatar",
          maxSelect: 1,
          maxSize: 5242880,
          mimeTypes: ["image/png", "image/jpeg", "image/webp"],
          thumbs: ["400x0"],
        },
      ],
    });
    app.save(profile);

    const links = new Collection({
      type: "base",
      name: "links",
      listRule: "",
      viewRule: "",
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { type: "text", name: "name", required: true, presentable: true },
        { type: "text", name: "icon", required: true },
        {
          type: "select",
          name: "type",
          required: true,
          maxSelect: 1,
          values: ["link", "copy"],
        },
        { type: "text", name: "value", required: true },
      ],
    });
    app.save(links);
  },
  (app) => {
    for (const name of ["links", "profile", "projects", "technologies"]) {
      app.delete(app.findCollectionByNameOrId(name));
    }
  },
);
