import React from "react"

export default function App() {
    const [unreadMessages, setUnreadMessages] = React.useState(["a", "b", "c"])
    
    return (
        <div>
           { 
              unreadMessages.length > 0 && /*So this condition is telling us that if [unreadMessage.lenght] is greater than {0}.
                                               which is true, because [abc stand for 3] SO 3 is greater than 0 which is true
                                                 then it should show us our unreadMessage with 3 in it.*/
              <h1>You have {unreadMessages.length} unread messages!</h1>
           }
        </div>
    )
}
