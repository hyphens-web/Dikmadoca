import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import { getAllCollaborators } from '@/lib/collaborators';
import { UserMenu } from '@/components/user-menu';
import { CollaboratorsList } from '@/components/collaborators-list';
import { Button } from '@/components/ui/button';
import { UserPlus } from 'lucide-react';
import Link from 'next/link';

export default async function CollaboratorsPage() {
  const user = await getSession();

  if (!user) {
    redirect('/login');
  }

  const collaborators = getAllCollaborators();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Sistema de Gerenciamento</h1>
          <UserMenu user={user} />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">Colaboradores</h2>
            <p className="text-muted-foreground">
              Gerencie todos os colaboradores cadastrados
            </p>
          </div>
          <Link href="/dashboard/collaborators/new">
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Novo Colaborador
            </Button>
          </Link>
        </div>

        <CollaboratorsList collaborators={collaborators} userId={user.id} />
      </main>
    </div>
  );
}
