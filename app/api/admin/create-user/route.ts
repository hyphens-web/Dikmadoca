import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { createUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const user = await getSession();

    if (!user || user.role !== 'admin_master') {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
    }

    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      );
    }

    const id = await createUser(name, email, password, 'admin_cadastro');

    return NextResponse.json({ success: true, id });
  } catch (error: any) {
    if (error.message?.includes('UNIQUE constraint failed')) {
      return NextResponse.json(
        { error: 'Este email já está cadastrado' },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Erro ao criar usuário' },
      { status: 500 }
    );
  }
}
