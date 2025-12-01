import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import { UserMenu } from '@/components/user-menu';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, UserPlus } from 'lucide-react';
import Link from 'next/link';

export default async function DashboardPage() {
  const user = await getSession();

  if (!user) {
    redirect('/login');
  }

  const roleLabel = user.role === 'admin_master' ? 'Admin Master' : 'Admin de Cadastro';

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Sistema de Gerenciamento</h1>
          <UserMenu user={user} />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">
            Bem-vindo, {user.name}!
          </h2>
          <p className="text-muted-foreground">
            Você está logado como <span className="font-semibold">{roleLabel}</span>
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="h-5 w-5" />
                Cadastrar Colaborador
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Adicione um novo colaborador ao sistema
              </p>
              <Link href="/dashboard/collaborators/new">
                <Button className="w-full">Novo Cadastro</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Gerenciar Colaboradores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Visualize, edite ou exclua colaboradores
              </p>
              <Link href="/dashboard/collaborators">
                <Button variant="outline" className="w-full">Ver Lista</Button>
              </Link>
            </CardContent>
          </Card>

          {user.role === 'admin_master' && (
            <Card className="hover:shadow-lg transition-shadow border-primary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Users className="h-5 w-5" />
                  Painel Admin
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Acesso exclusivo para Admin Master
                </p>
                <Link href="/admin">
                  <Button variant="default" className="w-full">Acessar</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
