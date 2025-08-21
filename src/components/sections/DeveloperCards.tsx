  import { Card, CardContent } from "../ui/card";
  
  interface AvatarConfig {
    type: "vector" | "background" | "image";
    vector?: string;
    group?: string;
    background?: string;
    src?: string;
    className: string;
  }

  interface DeveloperCard {
    position: string;
    avatar: AvatarConfig;
  }

  export const DeveloperCards = (): JSX.Element => {
    const developerCards: DeveloperCard[] = [
      // {
      //   position: "top-[799px] left-[500px]",
      //   avatar: {
      //     type: "vector",
      //     vector: "/flag1.svg",
      //     group: "/flag1.svg",
      //     className:
      //       "relative w-[23px] h-[23px] top-px left-px bg-white rounded-[21.01px] border-[0.53px] border-solid",
      //   },
      // },
      {
        position: "lg:top-[80%] top-[60%]  lg:left-[50%] sm:top-[90%] sm:top-[90%] sm:top-[85%] left-[15%] sm:left-[15%]",
        avatar: {
          type: "background",
          background: "bg-[url(/flag3.svg)] bg-[100%_100%]",
          className: "relative w-5 h-5 top-[3px] left-[3px] rounded-[32px]",
        },
      },
      {
        position: "xl:top-[64%] top-[75%] left-[40%] lg:top-[70%] sm:top-[60%] xl:left-[87%] sm:top-[70%] sm:top-[60%] sm:left-[50%] sm:left-[60%] lg:left-[80%]",
        avatar: {
          type: "image",
          src: "/flag4.svg",
          className:
            "relative w-[22px] h-[22px] top-0.5 left-0.5 rounded-[32px] overflow-hidden border border-solid border-white",
        },
      },
      {
        position: "xl:top-[20%] lg:top-[40%] sm:top-[48%] sm:left-[66%] lg:left-[80%] top-[90%] left-[10%]",
        avatar: {
          type: "image",
          src: "/flag2.svg",
          className: "absolute w-5 h-5 top-[3px] left-[3px] object-cover",
        },
      },
    ];

    const renderAvatar = (avatar: AvatarConfig) => {
      switch (avatar.type) {
        case "vector":
          return (
            <div className={`${avatar.className} max-w-[1500px]`}>
              <div className="relative w-[21px] h-[21px] -top-px -left-px">
                <div className="relative h-[21px]">
                  <img
                    className="absolute w-[11px] h-[21px] top-0 left-[5px]"
                    alt="Vector"
                    src={avatar.vector}
                  />
                  <img
                    className="absolute w-[21px] h-[18px] top-0.5 left-0"
                    alt="Group"
                    src={avatar.group}
                  />
                </div>
              </div>
            </div>
          );
        case "background":
          return <div className={`${avatar.className} ${avatar.background}`} />;
        case "image":
          if (avatar.src?.includes("flag")) {
            return (
              <div className={avatar.className}>
                <img
                  className="absolute w-5 h-5 top-0 left-0"
                  alt="Flag"
                  src={avatar.src}
                />
              </div>
            );
          }
          return (
            <img
              className={avatar.className}
              alt="Avatar"
              src={avatar.src}
            />
          );
        default:
          return null;
      }
    };

    return (
      <>
        {developerCards.map((card, index) => (
          <Card
            key={`dev-card-${index}`}
            className={`inline-flex flex-col h-[50px] items-start justify-center p-2.5 absolute ${card.position} bg-white bg-opacity-[0.6] rounded-xl shadow-[3.95px_3.95px_14.8px_#0000000d]`}
          >
            <CardContent className="p-0">
              <div className="inline-flex items-center gap-1 relative mt-[-2.06px] mb-[-2.06px]">
                <div className="relative w-[25.22px] h-[25.22px]">
                  {renderAvatar(card.avatar)}
                </div>

                <div className="inline-flex flex-col items-start gap-[2.13px] relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-0.53px] [font-family:'Sora',Helvetica] font-semibold text-[#242423] text-xs tracking-[0] leading-4 whitespace-nowrap">
                    Anastasiia Drozd
                  </div>
                  <div className="relative w-fit opacity-80 [font-family:'Sora',Helvetica] font-light text-[#242423] text-xs tracking-[-0.12px] leading-4 whitespace-nowrap">
                    Full Stack Developer
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </>
    );
  };