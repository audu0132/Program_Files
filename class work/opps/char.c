#include <stdio.h>

int main() 
    char i, j;
    clrscr();
    int k, sp=20;// Adjust the initial number of spaces as needed

    for (i='E';i>='A';i--) 
	{
        for (j = 'A'; j <= i; j++) 
		{
            printf("%c ", j);
            if(i<='E')
			{
        for (k = 1; k <= sp; k++) 
		{
            printf("  "); // Print 2 spaces for each space
            sp+=2;
        }
        

        for (j = i; j >= 'A'; j--) {
            printf("%c ", j);
        }
        printf("\n");
    }

    return 0;
}

