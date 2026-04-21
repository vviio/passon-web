import { createClient } from '@/lib/supabase/server';

export default async function Home() {
  const supabase = await createClient();

  const { data: question, error } = await supabase
    .from('questions')
    .select('id, question_text, answer')
    .limit(1)
    .single();

  if (error) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold text-red-600">연결 실패</h1>
        <pre className="mt-4 p-4 bg-gray-100 text-sm">
          {JSON.stringify(error, null, 2)}
        </pre>
      </main>
    );
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">PassOn — 연결 테스트</h1>
      <div className="border rounded p-6 bg-white shadow-sm">
        <p className="text-sm text-gray-500 mb-2">문제 ID: {question.id}</p>
        <p className="whitespace-pre-wrap">{question.question_text}</p>
        <p className="mt-4 text-sm text-gray-600">정답: {question.answer}</p>
      </div>
    </main>
  );
}
