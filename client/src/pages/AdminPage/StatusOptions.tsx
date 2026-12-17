import {
  SelectItem,
} from "@/components/ui/select";

import { STATUS_VALUES } from "@/helpers/statusOptions";

export default function StatusOptions() {
  return (
    Object.entries(STATUS_VALUES).map(([status,item]) => {
      return <SelectItem key={status} value={status} style={{color:item.color}}>{item.text}</SelectItem>
    })
  )
  
}
// STATUS_OPTIONS.map(({ status, label }) => (
//           <option key={status} value={status}>{label}</option>
//          ))}
//        </select>