import StatusOptions from '@/components/StatusOptions';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { DataTable } from '@/components/DataTable/DataTable';
import { createColumnHelper } from "@tanstack/react-table";
import type { complaint, complaintStatusE } from "@/api/types";
import type { DataTableFeatures } from '@/components/DataTable/data-table-features';
import { changeStatusComplaint } from '@/api/complaints';
import { useEffect } from 'react';
import { getComplaintsData,  } from '@/redux/complaints/complaintsSlice';
import { UserRole } from '@/redux/user/types';
import DropdownMenu from '@/components/DropdownMenu/DropdownMenu';
import { Ellipsis } from "lucide-react";
import { STATUS_VALUES } from '@/helpers/statusOptions';
import AdminActions from './AdminActions';
import Select from '@/components/Select/Select';




export default function AdminPage() {
  const complaints = useAppSelector((state) => state.complaints.complaints);
  const { user } = useAppSelector((state) => state.user);
  const columnHelper = createColumnHelper<DataTableFeatures, complaint>();
  const dispatch = useAppDispatch();

  useEffect(() => {

    if (!user) return

    if (user?.role === UserRole.ADMIN) {
      dispatch(getComplaintsData());
    }
  }, [dispatch, user?.id, user?.role]);




  //email,id,isOpen




  const columns = columnHelper.columns([
    columnHelper.accessor("id", { header: "number" }),
    columnHelper.accessor((complaint) => complaint.user?.email, {
      id: "email",
      header: "Email",
      cell: ({ getValue }) => getValue() ?? "—",
    }),
    columnHelper.accessor("text", { header: "text" }),

    columnHelper.accessor("status", {
      header: "status",
      cell: ({ getValue, row }) => (
        <Select
          options={<StatusOptions/>}
          style={{ color: STATUS_VALUES[getValue()].color }}
          value={STATUS_VALUES[getValue()].text}
          onChange={async (text: complaintStatusE) => {
          await changeStatusComplaint(STATUS_VALUES[text].status, row.original.id);
          }}
          label='Status'
        />
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: "actions",
      cell: ({row}) => {
        return (
          <DropdownMenu label='actions'
            items={<AdminActions
            email={row.original.user.email}
            complaintID={row.original.id} dispatch={dispatch} />}>
            <Ellipsis />
          </DropdownMenu>
        )
      },
    })


  ]);


  if (!user) return <div>..loading</div>


  return (
    <div>

      <h1>Admin Panel</h1>
      <div className="container mx-auto py-10">
        <DataTable columns={columns} data={complaints} />
      </div>
      {/* {complaints.map((complaint) => (
        <ComplaintCard key={complaint.id} complaint={complaint}  />
      ))} */}
    </div>
  )
}
