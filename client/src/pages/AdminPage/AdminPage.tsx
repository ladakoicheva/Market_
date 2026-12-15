import { STATUS_OPTIONS } from '@/helpers/statusOptions';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { DataTable } from '@/components/DataTable/DataTable';
import { createColumnHelper } from "@tanstack/react-table";
import type { complaint } from "@/api/types";
import type { DataTableFeatures } from '@/components/DataTable/data-table-features';
import { changeStatusComplaint } from '@/api/complaints';
import type React from 'react';
import { useEffect } from 'react';
import { getComplaintsData, openChat } from '@/redux/complaints/complaintsSlice';
import { UserRole } from '@/redux/user/types';
import DropdownMenu from '@/components/DropdownMenu/DropdownMenu';
import { Ellipsis } from "lucide-react";
import {
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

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
        <select
          style={{ color: STATUS_OPTIONS.find((c) => c.status == getValue())?.color }}
          value={getValue()}
          onChange={async (event: React.ChangeEvent<HTMLSelectElement>) => {
            const option = STATUS_OPTIONS.find(
              (item) => item.status === event.target.value
            );

            if (!option) return

            const result = await changeStatusComplaint(option.status, row.original.id);

          }}
        >
          {STATUS_OPTIONS.map(({ status, label }) => (
            <option key={status} value={status}>{label}</option>
          ))}
        </select>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: "actions",
      cell: ({ row }) => (

        // <button onClick={() => {
        //   const item = complaints.find((item) => item.id === row.original.id);
        //   const email = item?.user.email ?? ""
        //   dispatch(openChat({complaintID:row.original.id,email,isOpen:true}))
        // }
        // }>

        //   <MessageCircle />
        // </button>

        <DropdownMenu label='actions' items={[<DropdownMenuItem onClick={() => {
          const item = complaints.find((item) => item.id === row.original.id);
          const email = item?.user.email ?? ""
          dispatch(openChat({ complaintID: row.original.id, email, isOpen: true }))
        }
        }>text client</DropdownMenuItem>]}><Ellipsis /></DropdownMenu>
      ),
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
