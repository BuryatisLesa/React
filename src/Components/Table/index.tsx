import { TArrayOfUsers } from "../../type"
import { FunctionComponent, JSX} from "react"
import User from "../User";

interface ITableProps {
users: TArrayOfUsers
}

const Table: FunctionComponent<ITableProps> = ({users}): JSX.Element => {
return (
   <div>
       {
           users.map((user, index) => {
               return (
                   <User {...user} key={`user_${index}`}/>
               )
           })
       }
   </div>
)
}

export default Table