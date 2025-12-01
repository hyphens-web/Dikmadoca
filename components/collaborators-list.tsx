'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Collaborator } from '@/lib/collaborators';
import { formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { Pencil, Trash2, Eye } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface CollaboratorsListProps {
  collaborators: Collaborator[];
  userId: number;
}

export function CollaboratorsList({ collaborators, userId }: CollaboratorsListProps) {
  const router = useRouter();
  const [selectedCollab, setSelectedCollab] = useState<Collaborator | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir este colaborador?')) return;

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/collaborators/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        router.refresh();
      }
    } catch (error) {
      alert('Erro ao excluir colaborador');
    } finally {
      setIsDeleting(false);
    }
  };

  if (collaborators.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">Nenhum colaborador cadastrado ainda.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Departamento</TableHead>
                <TableHead>Cargo</TableHead>
                <TableHead>Cadastrado em</TableHead>
                <TableHead>Cadastrado por</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {collaborators.map((collab) => (
                <TableRow key={collab.id}>
                  <TableCell className="font-medium">{collab.full_name}</TableCell>
                  <TableCell>{collab.department}</TableCell>
                  <TableCell>{collab.position}</TableCell>
                  <TableCell>{formatDate(collab.created_at)}</TableCell>
                  <TableCell>{collab.creator_name}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedCollab(collab)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => router.push(`/dashboard/collaborators/${collab.id}/edit`)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(collab.id)}
                        disabled={isDeleting}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!selectedCollab} onOpenChange={() => setSelectedCollab(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detalhes do Colaborador</DialogTitle>
          </DialogHeader>
          {selectedCollab && (
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Nome Completo</p>
                <p className="text-lg">{selectedCollab.full_name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Departamento</p>
                <p className="text-lg">{selectedCollab.department}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Cargo</p>
                <p className="text-lg">{selectedCollab.position}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Cadastrado em</p>
                <p className="text-lg">{formatDate(selectedCollab.created_at)}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Cadastrado por</p>
                <p className="text-lg">{selectedCollab.creator_name}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
