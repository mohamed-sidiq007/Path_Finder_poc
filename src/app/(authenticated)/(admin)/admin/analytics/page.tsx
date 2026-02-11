import AdminAnalytics from '@/components/admin-details/admin-anaytics'
import { GetAnalyticsAction } from '@/utils/graphql/analytics/action';

const AdminAnalyticspage = async () => {
 const data = await GetAnalyticsAction()
  return <AdminAnalytics data={data}/>
};

export default AdminAnalyticspage
