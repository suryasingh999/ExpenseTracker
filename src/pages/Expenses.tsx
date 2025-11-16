import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom"
import MemberForm from "../components/MemberForm";
import { getTrips, saveTrips } from "../utils/storage";

function Expenses() {
    const [showForm, setShowForm] = useState(false);
    const toggleForm = () => setShowForm(prev => !prev);
    const [members, setMembers] = useState<any[]>([]);
    const [trips, setTrips] = useState<any[]>(getTrips());
    const [searchParams] = useSearchParams();
    const tripId = searchParams.get("tripId");

    useEffect(() => {
        const trip = trips.find((t: any) => t.id === tripId);
        if (trip) setMembers(trip.members);
    }, [tripId, trips]);

    const saveMembers = (updatedMembers: any[]) => {
        setMembers(updatedMembers);
        const updatedTrips = trips.map((t: any) => t.id === tripId ? { ...t, members: updatedMembers } : t);
        setTrips(updatedTrips);
        saveTrips(updatedTrips);
    }
    const removeMember = (name: string) => {
        saveMembers(members.filter(m => m.name !== name));
    }

    const navigate = useNavigate();
    function contribution(memberName: string) {
        navigate(`/contribution?tripId=${tripId}&member=${memberName}`);
    }
    function getsummary() {
        navigate(`/summary?tripId=${tripId}`);
    }

    return (
        <div className='h-[600px] bg-green-600 flex flex-col items-center'>
            <div className='p-5 flex justify-center text-white text-4xl'>
                <p className=''>Trip Expenses</p>
            </div>
            <div className='flex flex-col gap-4 justify-center p-7 w-[500px] '>
                <button onClick={toggleForm} className="text-gray-900 border rounded-lg p-2 hover:bg-blue-400 focus:outline-none hover:ring-2 hover:ring-blue-500">Add Group Member</button>
                {showForm && <MemberForm members={members} saveMembers={saveMembers} />}
            </div>
            <div className='mt-5'>
                <div>
                    <ul className=' flex flex-col gap-4 p-4 m-auto w-[750px]'>
                        {
                            members.map((m) => (
                                <li key={m.name} className=' flex items-center gap-5 p-3 bg-white rounded-lg shadow-md hover:scale-105 hover:cursor-pointer transition-all duration-300'>
                                    <span onClick={()=>contribution(m.name)} className='cursor-pointer'>{m.name}</span>
                                    <button onClick={()=>removeMember(m.name)} className='bg-red-400 p-1 rounded'>Remove</button>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
            <div className="flex justify-center items-center ">
                <button onClick={getsummary} className="border rounded-lg hover:scale-110 p-3 bg-red-300">Get Summary</button>
            </div>
        </div>
    )
}

export default Expenses