// handlers.ts（MSW v2以降ではこちら）
import { http } from "msw"; // ← rest ではなく http に変わった

type FormData = {
  name: string;
};
export const handlers = [
  http.post("/api/submit", async ({ request }) => {
    const body = (await request.json()) as FormData | null;

    if (!body || !body.name) {
      return new Response(JSON.stringify({ message: "名前は必須です" }), {
        status: 400,
      });
    }

    if (body.name.length < 5) {
      return new Response(
        JSON.stringify({ message: "5文字以上で入力してください" }),
        {
          status: 400,
        }
      );
    }

    return new Response(
      JSON.stringify({ message: "送信成功", received: body }),
      { status: 200 }
    );
  }),
];
