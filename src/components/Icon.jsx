// react-icons dan foydalanish
export {
  AiOutlineHome as IconHome,
  AiOutlineCalendar as IconCalendar,
  AiOutlineMessage as IconChat,
  AiOutlineTeam as IconUsers,
  AiOutlinePicture as IconImage,
  AiOutlinePlus as IconPlus,
  AiOutlineDelete as IconTrash,
  AiOutlineCheck as IconCheck,
  AiOutlineClockCircle as IconClock,
  AiOutlineUpload as IconUpload,
  AiOutlineEdit as IconEdit,
  AiOutlineClose as IconX,
  AiBell as IconBell,
  AiOutlineHeart as IconHeart,
  AiFillHome as IconHomeFill,
  AiFillCalendar as IconCalendarFill,
  AiFillMessage as IconChatFill,
  AiFillPicture as IconImageFill,
} from 'react-icons/ai';

export {
  MdGroups as IconGroupsFill,
} from 'react-icons/md';

// Wrapper komponent — o'lcham va rang bilan
export function Icon({ icon: IconComp, size = 22, color = 'currentColor', style = {} }) {
  if (!IconComp) return null;
  return <IconComp size={size} color={color} style={style} />;
}
