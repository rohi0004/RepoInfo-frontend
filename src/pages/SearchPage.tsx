import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/common/PageHeader";
import { RepositorySearchBar, RepositorySearchResults } from "@/components/repository";
import { useAddRepository, useRepositories, useRepositorySearch } from "@/hooks/queries";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { notify } from "@/components/feedback";
import { buildRoute, ROUTES } from "@/constants";

export default function SearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 350);
  const { data: searchResults, isLoading: isSearchLoading } =
    useRepositorySearch(debouncedQuery);
  const { data: allRepositories, isLoading: isAllLoading } = useRepositories();
  const addRepository = useAddRepository();

  async function handleSubmit(url: string) {
    setQuery(url);
    try {
      const repository = await addRepository.mutateAsync(url);
      notify.success(`Analyzing ${repository.fullName}…`);
      navigate(buildRoute(ROUTES.PROCESSING, { repoId: repository.id }));
    } catch (err) {
      notify.error((err as { message?: string })?.message ?? "Unable to add repository");
    }
  }

  const repositories = debouncedQuery.trim()
    ? (searchResults ?? [])
    : (allRepositories ?? []);
  const isLoading = debouncedQuery.trim() ? isSearchLoading : isAllLoading;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Search repositories"
        description="Find a repository you've analyzed or add a new one."
      />
      <RepositorySearchBar onSubmit={handleSubmit} isLoading={addRepository.isPending} />
      <RepositorySearchResults repositories={repositories} isLoading={isLoading} />
    </div>
  );
}
