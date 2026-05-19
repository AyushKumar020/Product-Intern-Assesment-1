import {
View,
Text,
FlatList,
Button,
Alert
} from "react-native";

import {
useState
} from "react";

import {
useQuery,
useMutation
} from "@tanstack/react-query";

import { eventService }
from "../api/eventService";

import LoadingView
from "../components/LoadingView";

import Toast from "react-native-toast-message";

export default function AttendeeScreen({
route
}:any){

const { eventId } =
route.params;

const [selected,setSelected] =
useState<string[]>([]);

const {
data:event,
isLoading
} = useQuery({

queryKey:[
"event",
eventId
],

queryFn:()=>
eventService
.fetchEventById(eventId)

});

const inviteMutation =
useMutation({

mutationFn:(
receiverId:string
)=>

eventService.sendInvite(
eventId,
receiverId
)

});

if(isLoading)
return <LoadingView/>

if(!event)
return <Text>No Event</Text>

const toggleSelect=(
id:string
)=>{

if(
selected.includes(id)
){

setSelected(

selected.filter(
x=>x!==id
)

);

}else{

setSelected([
...selected,
id
]);

}

};

const sendInvites =
async()=>{

for(
const id
of selected
){

await inviteMutation
.mutateAsync(id);

}

Toast.show({
type:"success",
text1:"Invites Sent"
});

setSelected([]);

};

return(

<View
style={{
flex:1,
padding:20
}}
>

<Text
style={{
fontSize:22,
fontWeight:"700",
marginBottom:20
}}
>
Attendees
</Text>

<FlatList

data={
event.attendees
}

keyExtractor={
(item)=>item.id
}

renderItem={({
item
})=>(

<View
style={{

padding:16,

marginBottom:12,

backgroundColor:
selected.includes(
item.id
)
?
"#dbeafe"
:
"#fff",

borderRadius:10
}}
>

<Text>
{item.name}
</Text>

<Button

title={
selected.includes(
item.id
)
?
"Selected"
:
"Select"
}

onPress={()=>
toggleSelect(
item.id
)
}

/>

</View>

)}
/>

<Button
title="Plan Together"
onPress={sendInvites}
/>

</View>

);

}