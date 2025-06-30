import { Subscript } from "lucide-react";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    // First create/update the profile
    const profileResponse = await fetch("https://a.klaviyo.com/api/profiles", {
      method: "POST",
      headers: {
        accept: "application/json",
        revision: "2024-02-15",
        "content-type": "application/json",
        Authorization: `Klaviyo-API-Key ${process.env.KLAVIYO_PRIVATE_KEY}`,
      },
      body: JSON.stringify({
        data: {
          type: "profile",
          attributes: {
            email: email,
            subscriptions: {
              email: {
                marketing: {
                  consent: "SUBSCRIBED",
                },
              },
            },
          },
        },
      }),
    });

    // Log raw response for debugging
    const responseText = await profileResponse.text();
    console.log("Raw profile response:", responseText);

    let profileData;
    try {
      profileData = JSON.parse(responseText);
    } catch (e) {
      console.error("Failed to parse profile response:", e);
      return NextResponse.json(
        {
          error: "Invalid response from Klaviyo",
          rawResponse: responseText,
          status: profileResponse.status,
        },
        { status: 500 }
      );
    }

    // Get the profile ID either from successful creation or from the duplicate error
    let profileId;
    if (profileResponse.ok) {
      profileId = profileData.data.id;
    } else if (profileResponse.status === 409) {
      profileId = profileData.errors[0]?.meta?.duplicate_profile_id;
      if (!profileId) {
        throw new Error("Could not find profile ID in duplicate error");
      }
    } else {
      return NextResponse.json(
        {
          error: "Failed to create profile",
          details: profileData,
          status: profileResponse.status,
        },
        { status: profileResponse.status }
      );
    }

    console.log("Using profile ID for subscription:", profileId);

    // Then subscribe the profile to the list
    const subscribeResponse = await fetch(
      `https://a.klaviyo.com/api/lists/${process.env.KLAVIYO_LIST_ID}/relationships/profiles/`,
      {
        method: "POST",
        headers: {
          accept: "application/json",
          revision: "2024-02-15",
          "content-type": "application/json",
          Authorization: `Klaviyo-API-Key ${process.env.KLAVIYO_PRIVATE_KEY}`,
        },
        body: JSON.stringify({
          data: [
            {
              type: "profile",
              id: profileId,
            },
          ],
        }),
      }
    );

    // Log raw subscribe response for debugging
    const subscribeText = await subscribeResponse.text();
    console.log("Raw subscribe response:", subscribeText);

    let subscribeData;
    try {
      subscribeData = subscribeText ? JSON.parse(subscribeText) : {};
    } catch (e) {
      console.error("Failed to parse subscribe response:", e);
      return NextResponse.json(
        {
          error: "Invalid response from Klaviyo subscription",
          rawResponse: subscribeText,
          status: subscribeResponse.status,
        },
        { status: 500 }
      );
    }

    if (!subscribeResponse.ok) {
      return NextResponse.json(
        {
          error: subscribeData.detail || "Failed to subscribe",
          klaviyoError: subscribeData,
          status: subscribeResponse.status,
        },
        { status: subscribeResponse.status }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Full error:", error);
    return NextResponse.json(
      {
        error: "Network error while trying to subscribe",
        details: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}
