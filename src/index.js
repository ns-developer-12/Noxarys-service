
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        success: true,
        name: "Noxarys Service",
        status: "online"
      });
    }

    return Response.json({
      success: false,
      error: "Route not found"
    }, {
      status: 404
    });
  }
};
