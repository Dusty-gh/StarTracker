import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Tag } from "@shared/schema";

interface TagsManagerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  parentPin: string;
}

export default function TagsManagerModal({ 
  open, 
  onOpenChange,
  parentPin
}: TagsManagerModalProps) {
  const [newTagName, setNewTagName] = useState("");
  const { toast } = useToast();

  const { data: tags = [], isLoading } = useQuery<Tag[]>({
    queryKey: ["/api/tags"],
    enabled: open,
  });

  const addTagMutation = useMutation({
    mutationFn: async (name: string) => {
      const res = await fetch("/api/tags", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Parent-Key": parentPin,
        },
        body: JSON.stringify({ name }),
        credentials: "include",
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ error: "Unknown error" }));
        throw new Error(errorData.error || `${res.status}: ${res.statusText}`);
      }

      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tags"] });
      setNewTagName("");
      toast({
        title: "Тег добавлен",
        description: "Новый тег успешно добавлен в список",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteTagMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/tags/${id}`, {
        method: "DELETE",
        headers: {
          "X-Parent-Key": parentPin,
        },
        credentials: "include",
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ error: "Unknown error" }));
        throw new Error(errorData.error || `${res.status}: ${res.statusText}`);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tags"] });
      toast({
        title: "Тег удалён",
        description: "Тег успешно удалён из списка",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = newTagName.trim();
    
    if (!trimmedName) {
      toast({
        title: "Ошибка",
        description: "Название тега не может быть пустым",
        variant: "destructive",
      });
      return;
    }

    addTagMutation.mutate(trimmedName);
  };

  const handleDeleteTag = (id: string) => {
    deleteTagMutation.mutate(id);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="sm:max-w-md"
        data-testid="modal-tags-manager"
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading">Настройка тегов GIF</DialogTitle>
          <DialogDescription>
            Управляйте тегами, которые используются для поиска GIF в Giphy
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <form onSubmit={handleAddTag} className="flex gap-2">
            <Input
              placeholder="Новый тег..."
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              disabled={addTagMutation.isPending}
              data-testid="input-new-tag"
            />
            <Button
              type="submit"
              size="icon"
              disabled={addTagMutation.isPending || !newTagName.trim()}
              data-testid="button-add-tag"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </form>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              Текущие теги ({tags.length})
            </h3>
            
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">
                Загрузка...
              </div>
            ) : tags.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                Нет тегов. Добавьте первый тег выше.
              </div>
            ) : (
              <div className="max-h-64 overflow-y-auto space-y-2">
                {tags.map((tag) => (
                  <div
                    key={tag.id}
                    className="flex items-center justify-between gap-2 p-3 rounded-lg bg-card border hover-elevate"
                    data-testid={`tag-item-${tag.id}`}
                  >
                    <span className="font-medium">{tag.name}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteTag(tag.id)}
                      disabled={deleteTagMutation.isPending}
                      data-testid={`button-delete-tag-${tag.id}`}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
