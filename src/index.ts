export default {
  async fetch(request) {
    return new Response(request.url);
  },
} satisfies ExportedHandler;
