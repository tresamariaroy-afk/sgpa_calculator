import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("KTU SGPA CALCULATOR (JAVA)");

        System.out.print("How many subjects? ");
        int n = sc.nextInt();

        double total = 0;

        for (int i = 1; i <= n; i++) {
            System.out.print("Enter Subject " + i + " Grade Point: ");
            total += sc.nextDouble();
        }

        double sgpa = total / n;

        System.out.println("\nSGPA = " + sgpa);

        sc.close();
    }
}