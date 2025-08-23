import CustomersTable from '@/app/ui/customers/table';
import { fetchFilteredCustomers } from '@/app/lib/data';
export const dynamic = "force-dynamic";


export default async function CustomersPage() {
  const customers = await fetchFilteredCustomers('');

  return <CustomersTable customers={customers} />;
}
