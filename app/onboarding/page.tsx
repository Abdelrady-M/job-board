import { OnBoardingForm } from "@/components/forms/onboarding/onBoardingForm";
import { checkIfOnboardingCompleted, requireUser } from "../utils/helpers";

export default async function onBoardingPage() {
  const session = await requireUser();

  await checkIfOnboardingCompleted(session.id as string);
  return (
    <div className="min-h-screen w-screen py-10 flex flex-col items-center justify-center">
      <OnBoardingForm />
    </div>
  );
}
