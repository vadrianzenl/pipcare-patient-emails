import Layout from '../components/layout/layout';
import Image from '../components/image/image';
import { Section } from '@react-email/section';
import { Link } from '@react-email/link';
import { Heading } from '@react-email/heading';
import { Text } from '@react-email/text';
import { Button } from '@react-email/button';
import Divider from '../components/divider/hr';

const SignupCompleted = () => {
  return (
    <Layout title="Signup Completed">
      <Section className="flex items-center justify-center max-w-[600px] font-sans">
        <Section className="flex items-center justify-center my-8">
          <Image src="https://guan-app-cdn.s3.us-east-1.amazonaws.com/logo.png" alt="Pip Logo" />
        </Section>
        <Section className="flex items-center justify-center">
          <Image width="100%" src="https://guan-app-cdn.s3.us-east-1.amazonaws.com/reminder.png" alt="Pip reminder icon" />
        </Section>
        <Section className="flex items-center justify-center text-center p-6 w-full">
          <Heading as="h1" className="font-normal underline decoration-blue-200 mb-6"><Link href="https://www.youtube.com/watch?v=Je3u3RsVPUc" className="text-blue-200">We know this journey can be overwhelming</Link></Heading>
          <Text className="text-lg text-gray-600">Pip Care has partnered with UPMC & your clinical team.</Text>
          <Text className="text-lg text-gray-600">Pip Care assigns you a dedicated health coach to guide you through every step of the preparation and recovery process.</Text>
          <Text className="text-lg text-gray-600">Your health coach will be there to answer any questions that you have and will communicate with the clinical team at UPMC to ensure you are staying on track over the next few months.  Our goal is for you to have a quick & smooth recovery!</Text>
          <Text className="text-lg text-gray-600">But for us to help, you'll need to register first, and from there we can connect you with your dedicated health coach.</Text>
          <Text className="text-lg text-gray-600">Remember that Pip Care is a FREE service provided by UPMC!</Text>
          <Heading as="h1" className="font-normal text-gray-600">Click below to meet your health coach today!</Heading>
        </Section>
        <Section className="flex items-center justify-center text-center w-full my-4">
          <Button
            href="https://web.pipcare.com/sign-up?tenant=UPMC"
            className="bg-lime-green py-4 px-8 text-3xl font-bold rounded"
          >
            Get started Now
          </Button>
        </Section>
        <Section className="w-full mt-20 px-6">
          <Divider className="w-full"></Divider>
          <Text className="flex flex-col w-full text-center text-xs text-gray-500">
            <span>Pip - Your surgery sidekick</span>
            <span>Pip Care, Inc., 85 5th Ave 8th Floor, New York, NY 10003, USA</span>
            <a href="mailto:hello@pipcare.com" className="text-gray-500 underline decoration-gray-500 mt-4" target="_blank">Unsubscribe</a>
          </Text>
        </Section>
      </Section>
    </Layout>
  )
}

export default SignupCompleted;
