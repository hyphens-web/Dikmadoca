import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import { deleteCollaborator, updateCollaborator, getCollaborator } from '@/lib/collaborators';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getSession();
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
    }

    const collaborator = getCollaborator(parseInt(params.id));

    if (!collaborator) {
      return NextResponse.json({ error: 'Colaborador não encontrado' }, { status: 404 });
    }

    return NextResponse.json(collaborator);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar colaborador' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getSession();
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
    }

    const { fullName, department, position } = await request.json();

    updateCollaborator(parseInt(params.id), fullName, department, position, user.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar colaborador' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getSession();
    if (!user) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
    }

    deleteCollaborator(parseInt(params.id), user.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao excluir colaborador' }, { status: 500 });
  }
}
