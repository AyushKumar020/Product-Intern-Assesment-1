import {
NavigationContainer
} from "@react-navigation/native";

import {
createNativeStackNavigator
}
from "@react-navigation/native-stack";

import EventFeedScreen
from "../screens/EventFeedScreen";

import EventDetailScreen
from "../screens/EventDetailScreen";

import AttendeeScreen
from "../screens/AttendeeScreen";

import InviteScreen
from "../screens/InviteScreen";

const Stack =
createNativeStackNavigator();

export default function AppNavigator(){

return(

<NavigationContainer>

<Stack.Navigator>

<Stack.Screen
name="Events"
component={EventFeedScreen}
/>

<Stack.Screen
name="EventDetail"
component={EventDetailScreen}
/>
<Stack.Screen
name="Attendees"
component={AttendeeScreen}
/>

<Stack.Screen
name="Invites"
component={InviteScreen}
/>

</Stack.Navigator>

</NavigationContainer>

);
}