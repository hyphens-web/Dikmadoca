import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { createCollaborator } from '@/lib/collaborators';

export async function POST(request: NextRequest) {
  try {
    const user = await getSession();

    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
    }

    const { fullName, department, position } = await request.json();

    if (!fullName || !department || !position) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      );
    }

    const id = createCollaborator(fullName, department, position, user.id);

    return NextResponse.json({ success: true, id });
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro ao criar colaborador' },
      { status: 500 }
    );
  }
}
