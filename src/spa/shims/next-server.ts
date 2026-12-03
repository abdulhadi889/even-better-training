export class NextResponse extends Response {
  static json(data: unknown, init?: ResponseInit) {
    return Response.json(data, init);
  }

  static redirect(url: string | URL, status = 307) {
    return Response.redirect(url, status);
  }

  static next() {
    return new Response(null, { status: 200 });
  }
}

export class NextRequest extends Request {}
