import { AnswerList } from "@/components/home/AnswerList";
import {
	HOME_ANSWERS,
	HOME_ANSWERS_HEADING,
	HOME_ANSWERS_SUBTITLE,
} from "@/lib/home-steps";

export function AnswerRows() {
	return (
		<AnswerList
			id="answers"
			heading={HOME_ANSWERS_HEADING}
			subtitle={HOME_ANSWERS_SUBTITLE}
			rows={HOME_ANSWERS}
			className="rc-defer mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-14"
		/>
	);
}
