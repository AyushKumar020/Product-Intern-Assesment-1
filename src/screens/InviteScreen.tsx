import {
View,
Text,
FlatList,
Button
} from "react-native";

import {
useQuery,
useMutation,
useQueryClient
} from "@tanstack/react-query";

import { eventService }
from "../api/eventService";

import LoadingView
from "../components/LoadingView";

import Toast from "react-native-toast-message";

export default function InviteScreen(){

const queryClient =
useQueryClient();

const {
data,
isLoading
} = useQuery({

queryKey:["invites"],

queryFn:()=>
eventService.fetchInvites()

});

const acceptMutation =
useMutation({

mutationFn:(id:string)=>
eventService.acceptInvite(id),

onSuccess:()=>{

queryClient.invalidateQueries({
queryKey:["invites"]
});

Toast.show({
type:"success",
text1:"Invite Accepted"
});

}

});

const rejectMutation =
useMutation({

mutationFn:(id:string)=>
eventService.rejectInvite(id),

onSuccess:()=>{

queryClient.invalidateQueries({
queryKey:["invites"]
});

Toast.show({
type:"error",
text1:"Invite Rejected"
});

}

});

if(isLoading)
return <LoadingView/>

return(

<View
style={{
flex:1,
padding:20
}}
>

<Text
style={{
fontSize:24,
fontWeight:"700",
marginBottom:20
}}
>
Invites
</Text>

<FlatList

data={data}

keyExtractor={
(item)=>item.id
}

ListEmptyComponent={
<Text>
No Invites Yet
</Text>
}

renderItem={({
item
})=>(

<View
style={{

backgroundColor:"#fff",

padding:16,

marginBottom:16,

borderRadius:10
}}
>

<Text>
Invite Status:
{" "}
{item.status}
</Text>

<Text>
Event:
{" "}
{item.eventId}
</Text>

{
item.status==="pending"
&&(

<View
style={{
marginTop:12
}}
>

<Button
title="Accept"

onPress={()=>
acceptMutation
.mutate(item.id)
}
disabled={
acceptMutation.isPending
}
/>

<View
style={{
height:10
}}
/>

<Button
title="Reject"

color="red"

onPress={()=>
rejectMutation
.mutate(item.id)
}
/>

</View>

)

}

</View>

)}
/>

</View>

);

}