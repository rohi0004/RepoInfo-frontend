import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Github } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { repositorySearchSchema, type RepositorySearchFormValues } from "@/utils";

interface RepositorySearchBarProps {
  onSubmit: (url: string) => void;
  isLoading?: boolean;
}

export function RepositorySearchBar({ onSubmit, isLoading }: RepositorySearchBarProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RepositorySearchFormValues>({
    resolver: zodResolver(repositorySearchSchema),
    defaultValues: { query: "" },
  });

  const submit = handleSubmit((values) => {
    onSubmit(values.query);
  });

  return (
    <form
      onSubmit={submit}
      className="flex w-full flex-col gap-3 sm:flex-row sm:items-start"
    >
      <div className="flex-1">
        <Input
          leftIcon={<Github className="h-4 w-4" />}
          placeholder="Paste a GitHub URL or owner/repo"
          error={errors.query?.message}
          {...register("query")}
        />
      </div>
      <Button type="submit" isLoading={isLoading}>
        Analyze repository
      </Button>
    </form>
  );
}
