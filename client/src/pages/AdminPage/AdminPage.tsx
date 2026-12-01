import ComplaintCard from '../../components/ComplaintCard/ComplaintCard';
import { useAppSelector } from '../../redux/hooks';


export default function AdminPage() {
  const complaints = useAppSelector((state) => state.complaints.complaints);
  // const [isStatusChange, setIsStatusChange] = useState(false);


  // const changeStatus = () => {
  //   setIsStatusChange(true)
  // }


  console.log(complaints)

  return (
    <div>
      {/* {isStatusChange && <ChangeStatusModal />} */}
      <h1>Admin Panel</h1>
      {complaints.map((complaint) => (
        <ComplaintCard key={complaint.id} complaint={complaint}  />
      ))}
    </div>
  )
}
