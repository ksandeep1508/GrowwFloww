import { getGreeting } from '../utils/progressUtils';
import { PROFILE } from '../utils/profile';

export default function Greeting() {
  const greeting = getGreeting(new Date());
  return (
    <div className="pt-6 pb-2">
      <h2 className="text-2xl sm:text-[28px] font-bold text-[#171747] tracking-tight">
        {greeting}, {PROFILE.name}! <span className="inline-block">👋</span>
      </h2>
      <p className="text-[#777792] mt-1.5 text-sm sm:text-[15px]">
        Plan your tasks and make today count.
      </p>
    </div>
  );
}
