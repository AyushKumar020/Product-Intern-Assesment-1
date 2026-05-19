import {
FlatList,
View,
Button
}
from "react-native";

import { useEvents }
    from "../hooks/useEvents";

import LoadingView
    from "../components/LoadingView";

import EmptyState
    from "../components/EmptyState";

import EventCard
    from "../components/EventCard";

export default function EventFeedScreen({
    navigation
}: any) {

    const {
        data,
        isLoading,
        isError
    } = useEvents();

    if (isLoading) {
        return <LoadingView />;
    }

    if (isError) {
        return <EmptyState />;
    }

    return (

        <View style={{ flex: 1, padding: 16 }}>
            <Button

title="Open Invite Center"

onPress={()=>
navigation.navigate(
"Invites"
)
}

/>

            <FlatList
                data={data}

                keyExtractor={(item) =>
                    item.id
                }

                renderItem={({ item }) => (
                    <EventCard

                        event={item}

                        onPress={() =>

                            navigation.navigate(
                                "EventDetail",

                                {
                                    eventId: item.id
                                }

                            )

                        }

                    />
                )}
            />

        </View>
    );
}