import { Pie } from "react-chartjs-2";
import { Chart as chartjs, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { useSearchParams } from "react-router-dom";
import { useEffect,useState } from "react";
import { getTrips } from "../utils/storage";

chartjs.register(ArcElement, Tooltip, Legend, ChartDataLabels);

function Contribution() {
    const [searchParams] = useSearchParams();
    const tripId = searchParams.get("tripId");
    const memberName = searchParams.get("member");
    const [member, setMember] = useState<any>(null);

    useEffect(() => {
        const trips = getTrips();
        const trip = trips.find((t:any)=>t.id===tripId);
        if(trip){
            const m = trip.members.find((x:any)=>x.name===memberName);
            setMember(m);
        }
    }, [tripId, memberName]);

    if(!member) return <div>Loading...</div>;

    const expdata = {
        labels:["Travel","Food","Hotel","Activities","Sightseeing"],
        datasets:[{data:[member.expenses.travel, member.expenses.food, member.expenses.hotel, member.expenses.activities, member.expenses.sightseeing], backgroundColor:["#0088FE","#00C49F","#FFBB28","#FF8042","#AA336A"]}]
    };

    const options = {
        plugins: {
            legend: {
                position: "bottom"
            },
            datalabels: {
                color: "#fff",
            }
        }
    };

    return (
        <div className="bg-green-600 flex flex-col">

            <div className="flex justify-center p-4 "><span className="text-white text-xl">{member.name}'s Contribution</span></div>

            <div className="h-[600px] flex">
                <div className="border flex-1 flex justify-center p-1">
                    <div className="p-3 w-[80%]" >
                        <Pie data={expdata} options={options} />
                    </div>
                </div>
                {/* <div className="border flex-1 p-3">
                    <ul>
                        {
                           contri.map((con)=>(
                            <div className="flex gap-4 text-white text-xl">
                                <div className="flex-1 ">{Object.keys(con)[0]}</div>
                                <div className="flex-1">{Object.values(con)[0]}</div>
                            </div>
                           ))  
                        }
                    </ul>
                </div> */}
            </div>

            <div className="border h-[400px]">

            </div>
        </div>
    );
}

export default Contribution;