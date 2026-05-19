import {
TouchableOpacity,
View,
Text,
Image
} from "react-native";

import { Event }
from "../types";

interface Props{
event:Event;
onPress:()=>void;
}

export default function EventCard({
event,
onPress
}:Props){

return(

<TouchableOpacity
onPress={onPress}
>

<View
style={{

backgroundColor:"#fff",

padding:16,

marginBottom:16,

borderRadius:12,

elevation:4
}}
>

<Text
style={{
fontSize:18,
fontWeight:"700"
}}
>
{event.title}
</Text>

<Text>
{event.description}
</Text>

<Text>

Capacity:

{" "}

{event.attendees.length}

/

{event.capacity}

</Text>

</View>
<Image

source={

event.image
?

{ uri:event.image }

:

require("../../assets/fallback.png")

}

style={{
height:140,
borderRadius:12,
marginBottom:12
}}

/>
</TouchableOpacity>


);
}