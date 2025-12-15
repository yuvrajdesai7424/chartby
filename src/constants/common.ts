export type TraderExperienceId = "newbie" | "intermediate" | "experienced" | "expert";

export interface TraderExperienceOption {
  id:TraderExperienceId;
  label: string;
  iconKey: TraderExperienceId;
}

export const TRADER_EXPERIENCE_OPTIONS: TraderExperienceOption[] = [
  {
    id: "newbie",
    label: "Newbie (< 1 yr)",
    iconKey: "newbie",
  },
  {
    id: "intermediate",
    label: "Intermediate (1–2 yr)",
    iconKey: "intermediate",
  },
  {
    id: "experienced",
    label: "Experienced (3–5 yr)",
    iconKey: "experienced",
  },
  {
    id: "expert",
    label: "Expert (5+ yr)",
    iconKey: "expert",
  },
];

export const brokerList = [
        {
            label: "Phoenix Baker",
            id: "@phoenix",
            supportingText: "@phoenix",
            avatarUrl: "https://www.untitledui.com/images/avatars/phoenix-baker?fm=webp&q=80",
        },
        {
            label: "Olivia Rhye",
            id: "@olivia",
            supportingText: "@olivia",
            avatarUrl: "https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80",
        },
        {
            label: "Lana Steiner",
            id: "@lana",
            supportingText: "@lana",
 
            avatarUrl: "https://www.untitledui.com/images/avatars/lana-steiner?fm=webp&q=80",
        },
        {
            label: "Demi Wilkinson",
            id: "@demi",
            supportingText: "@demi",
            avatarUrl: "https://www.untitledui.com/images/avatars/demi-wilkinson?fm=webp&q=80",
        },
        {
            label: "Candice Wu",
            id: "@candice",
            supportingText: "@candice",
            avatarUrl: "https://www.untitledui.com/images/avatars/candice-wu?fm=webp&q=80",
        },
        {
            label: "Natali Craig",
            id: "@natali",
            supportingText: "@natali",
            avatarUrl: "https://www.untitledui.com/images/avatars/natali-craig?fm=webp&q=80",
        },
        {
            label: "Abraham Baker",
            id: "@abraham",
            supportingText: "@abraham",
            avatarUrl: "https://www.untitledui.com/images/avatars/abraham-baker?fm=webp&q=80",
        },
        { label: "Adem Lane", id: "@adem", supportingText: "@adem", avatarUrl: "https://www.untitledui.com/images/avatars/adem-lane?fm=webp&q=80" },
        {
            label: "Jackson Reed",
            id: "@jackson",
            supportingText: "@jackson",
            avatarUrl: "https://www.untitledui.com/images/avatars/jackson-reed?fm=webp&q=80",
        },
        {
            label: "Jessie Meyton",
            id: "@jessie",
            supportingText: "@jessie",
            avatarUrl: "https://www.untitledui.com/images/avatars/jessie-meyton?fm=webp&q=80",
        },
    ];