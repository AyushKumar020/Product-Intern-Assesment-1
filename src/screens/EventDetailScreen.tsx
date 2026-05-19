import {
  View,
  Text,
  Button,
  Alert
} from "react-native";

import {
  useMutation,
  useQuery,
  useQueryClient
} from "@tanstack/react-query";

import { eventService }
from "../api/eventService";

import LoadingView
from "../components/LoadingView";

import Toast from "react-native-toast-message";

export default function EventDetailScreen({
route,
navigation
}:any) {

  const { eventId } =
    route.params;

  const queryClient =
    useQueryClient();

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

  const rsvpMutation =
    useMutation({

      mutationFn:()=>
        eventService.rsvp(eventId),

      onSuccess:() => {

        queryClient.invalidateQueries({
          queryKey:["events"]
        });

        queryClient.invalidateQueries({
          queryKey:[
            "event",
            eventId
          ]
        });
      }
    });

  const cancelMutation =
    useMutation({

      mutationFn:()=>
        eventService.revokeRSVP(eventId),

      onSuccess:()=>{

        queryClient.invalidateQueries({
          queryKey:["events"]
        });

        queryClient.invalidateQueries({
          queryKey:[
            "event",
            eventId
          ]
        });
      }
    });

  if (isLoading)
    return <LoadingView />;

  if (!event)
    return <Text>Event Missing</Text>;

  return (

    <View
      style={{
        flex:1,
        padding:20
      }}
    >

      <Text
        style={{
          fontSize:24,
          fontWeight:"700"
        }}
      >
        {event.title}
      </Text>

      <Text
        style={{
          marginVertical:12
        }}
      >
        {event.description}
      </Text>

      <Text>
        Going:
        {" "}
        {event.attendees.length}
        /
        {event.capacity}
      </Text>

      <Text>
        Waitlist:
        {" "}
        {event.waitlist.length}
      </Text>

      <View
        style={{
          marginTop:20
        }}
      >

        <Button
title={
rsvpMutation.isPending
?
"Submitting..."
:
"RSVP"
}
          onPress={() => {

            rsvpMutation.mutate(
              undefined,

              {
                onSuccess:(data)=>{

                  if (
                    data.status ===
                    "waitlisted"
                  ) {

                    Toast.show({
type:"info",
text1:"Added To Waitlist",
text2:`Position ${data.position}`
});

                  } else {

                    Toast.show({
type:"success",
text1:"RSVP Successful",
text2:"You're going to this event!"
});
                  }
                }
              }
            );
          }}
        />

      </View>

      <View
        style={{
          marginTop:12
        }}
      >

        <Button
title={
cancelMutation.isPending
?
"Cancelling..."
:
"Cancel RSVP"
}
          color="red"

          onPress={()=>
            cancelMutation.mutate()
          }
        />

      </View>

      <View
style={{
marginTop:20
}}
>

<Button

title="View Attendees"

onPress={()=>

navigation.navigate(
"Attendees",
{
eventId
}
)

}

/>

</View>

    </View>
  );
}