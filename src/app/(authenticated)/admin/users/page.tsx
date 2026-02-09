import AdminUsers from '@/components/admin-details/admin-users'
import { getUsersAction } from '@/utils/graphql/users/action'

const AdminUserspage = async () => {
   const usersRes = await getUsersAction({
    filter: {
      limit: 20,
      page: 1,
      role: null,
      search: null,
      sortOrder: "DESC",
    },
  })
  return <AdminUsers initialData={usersRes?.users}/>
}

export default AdminUserspage
