

import StudentResources from "@/components/student-details/student-resources";
import { getAllResourcesAction } from "@/utils/graphql/resources/action";
import { DEFAULT_PAGINATION } from "@/utils/constant";

const StudentResourcePage = async () => {
  const res = await getAllResourcesAction({
    page: DEFAULT_PAGINATION?.PAGE,
    limit: DEFAULT_PAGINATION?.LIMIT,
    search: "",
    resource_type: null,
  });
   
  const resources = res?.GetAllResources?.items ?? [];

  return <StudentResources resources={resources} />;
};

export default StudentResourcePage;
